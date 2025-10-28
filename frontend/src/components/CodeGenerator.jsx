import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, RefreshCw, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export const CodeGenerator = ({ onGenerate }) => {
  const [counterName, setCounterName] = useState('');
  const [expiryHours, setExpiryHours] = useState('24');
  const [generatedCode, setGeneratedCode] = useState('');

  const generateCode = () => {
    if (!counterName.trim()) {
      toast.error('Please enter a counter name');
      return;
    }

    // Generate a random 8-character code
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const expiryDate = new Date();
    expiryDate.setHours(expiryDate.getHours() + parseInt(expiryHours));

    const codeData = {
      code,
      counterName,
      expiryDate: expiryDate.toISOString(),
      expiryHours: parseInt(expiryHours)
    };

    setGeneratedCode(code);
    onGenerate(codeData);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    toast.success('Code copied to clipboard!');
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Generate Access Code
        </CardTitle>
        <CardDescription>
          Create a new access code for counter check-in
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="counterName">Counter Name</Label>
            <Input
              id="counterName"
              placeholder="e.g., Main Counter, Counter A"
              value={counterName}
              onChange={(e) => setCounterName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="expiryHours">Expiry (Hours)</Label>
            <Input
              id="expiryHours"
              type="number"
              min="1"
              max="168"
              value={expiryHours}
              onChange={(e) => setExpiryHours(e.target.value)}
            />
          </div>
        </div>

        <Button
          onClick={generateCode}
          className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          size="lg"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Generate Code
        </Button>

        {generatedCode && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border-2 border-primary/20"
          >
            <p className="text-sm text-muted-foreground mb-2">Generated Code</p>
            <div className="flex items-center gap-2">
              <code className="text-2xl font-mono font-bold tracking-wider flex-1">
                {generatedCode}
              </code>
              <Button
                size="icon"
                variant="outline"
                onClick={copyToClipboard}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Valid for {expiryHours} hours
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
};

export default CodeGenerator;