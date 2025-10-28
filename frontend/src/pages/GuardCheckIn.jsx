import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, Check, X, Clock, User, LogOut, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const GuardCheckIn = ({ onLogout }) => {
  const navigate = useNavigate();
  const [userName] = useState(localStorage.getItem('userName') || 'Guard');
  const [accessCode, setAccessCode] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [recentCheckIns, setRecentCheckIns] = useState([]);

  useEffect(() => {
    // Load recent check-ins for this guard
    const records = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
    const guardRecords = records.filter(r => r.guardName === userName);
    setRecentCheckIns(guardRecords.slice(-5).reverse());
  }, [userName]);

  const handleCheckIn = async () => {
    if (!accessCode.trim()) {
      toast.error('Please enter an access code');
      return;
    }

    setIsValidating(true);

    // Simulate validation delay
    setTimeout(() => {
      const activeCodes = JSON.parse(localStorage.getItem('activeCodes') || '[]');
      const validCode = activeCodes.find(code => 
        code.code === accessCode && code.status === 'active'
      );

      if (validCode) {
        // Update code status
        const updatedCodes = activeCodes.map(code => 
          code.code === accessCode 
            ? { ...code, status: 'used', usedBy: userName, usedAt: new Date().toISOString() }
            : code
        );
        localStorage.setItem('activeCodes', JSON.stringify(updatedCodes));

        // Create attendance record
        const record = {
          guardName: userName,
          counterName: validCode.counterName,
          timestamp: new Date().toISOString(),
          code: accessCode
        };

        const records = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
        records.push(record);
        localStorage.setItem('attendanceRecords', JSON.stringify(records));

        toast.success(
          <div>
            <p className="font-semibold">Check-in successful!</p>
            <p className="text-sm">Counter: {validCode.counterName}</p>
          </div>
        );

        setAccessCode('');
        setRecentCheckIns([record, ...recentCheckIns].slice(0, 5));
      } else {
        toast.error('Invalid or expired access code');
      }

      setIsValidating(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isValidating) {
      handleCheckIn();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-secondary rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Guard Check-In</h1>
                <p className="text-sm text-muted-foreground">Hello, {userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => navigate('/attendance')}
              >
                <History className="w-4 h-4 mr-2" />
                History
              </Button>
              <Button
                variant="outline"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Check-In Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="mb-8 border-2">
            <CardHeader className="text-center pb-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="w-20 h-20 mx-auto mb-4 bg-gradient-secondary rounded-full flex items-center justify-center"
              >
                <LogIn className="w-10 h-10 text-secondary-foreground" />
              </motion.div>
              <CardTitle className="text-2xl">Enter Access Code</CardTitle>
              <CardDescription>
                Input the code provided by your captain to check in
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="accessCode" className="text-base">Access Code</Label>
                <Input
                  id="accessCode"
                  type="text"
                  placeholder="Enter your access code"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                  onKeyPress={handleKeyPress}
                  className="text-lg h-14 text-center tracking-wider font-mono"
                  maxLength={8}
                  disabled={isValidating}
                />
              </div>

              <Button
                onClick={handleCheckIn}
                disabled={isValidating || !accessCode}
                className="w-full h-14 text-lg bg-gradient-secondary hover:opacity-90 transition-opacity"
                size="lg"
              >
                <AnimatePresence mode="wait">
                  {isValidating ? (
                    <motion.span
                      key="validating"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Clock className="w-5 h-5 animate-spin" />
                      Validating...
                    </motion.span>
                  ) : (
                    <motion.span
                      key="checkin"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Check In Now
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Check-Ins */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Your Recent Check-Ins
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentCheckIns.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <History className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No check-ins yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentCheckIns.map((record, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-success" />
                        </div>
                        <div>
                          <p className="font-medium">{record.counterName}</p>
                          <p className="text-sm text-muted-foreground">
                            Code: {record.code}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {new Date(record.timestamp).toLocaleTimeString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(record.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default GuardCheckIn;