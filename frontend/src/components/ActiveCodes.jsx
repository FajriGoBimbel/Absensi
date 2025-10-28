import { motion } from 'framer-motion';
import { Clock, Copy, XCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export const ActiveCodes = ({ codes, onRevoke }) => {
  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied to clipboard!');
  };

  const getTimeRemaining = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diff = expiry - now;

    if (diff <= 0) return 'Expired';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Active Codes
        </CardTitle>
        <CardDescription>
          Currently valid access codes ({codes.length})
        </CardDescription>
      </CardHeader>
      <CardContent>
        {codes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No active codes</p>
            <p className="text-sm">Generate a code to get started</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
            {codes.map((code, index) => (
              <motion.div
                key={code.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-muted/50 rounded-lg border border-border"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-lg font-mono font-bold">
                        {code.code}
                      </code>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6"
                        onClick={() => copyCode(code.code)}
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {code.counterName}
                    </p>
                  </div>
                  <Badge 
                    variant={code.status === 'active' ? 'default' : 'secondary'}
                    className={code.status === 'active' ? 'bg-success' : ''}
                  >
                    {code.status === 'active' ? (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    ) : null}
                    {code.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{getTimeRemaining(code.expiryDate)}</span>
                  </div>
                  {code.status === 'active' && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => onRevoke(code.id)}
                    >
                      <XCircle className="w-3 h-3 mr-1" />
                      Revoke
                    </Button>
                  )}
                  {code.status === 'used' && code.usedBy && (
                    <p className="text-xs text-muted-foreground">
                      Used by: {code.usedBy}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ActiveCodes;