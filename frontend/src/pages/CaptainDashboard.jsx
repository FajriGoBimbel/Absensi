import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, RefreshCw, Users, CheckCircle, Clock, BarChart3, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import CodeGenerator from '@/components/CodeGenerator';
import ActiveCodes from '@/components/ActiveCodes';
import StatsOverview from '@/components/StatsOverview';

export const CaptainDashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [userName] = useState(localStorage.getItem('userName') || 'Captain');
  const [activeCodes, setActiveCodes] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  useEffect(() => {
    // Load data from localStorage
    const codes = JSON.parse(localStorage.getItem('activeCodes') || '[]');
    const records = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
    setActiveCodes(codes);
    setAttendanceRecords(records);
  }, []);

  const handleGenerateCode = (codeData) => {
    const newCode = {
      ...codeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'active',
      usedBy: null
    };
    
    const updatedCodes = [...activeCodes, newCode];
    setActiveCodes(updatedCodes);
    localStorage.setItem('activeCodes', JSON.stringify(updatedCodes));
    toast.success('Access code generated successfully!');
  };

  const handleRevokeCode = (codeId) => {
    const updatedCodes = activeCodes.filter(code => code.id !== codeId);
    setActiveCodes(updatedCodes);
    localStorage.setItem('activeCodes', JSON.stringify(updatedCodes));
    toast.success('Code revoked successfully');
  };

  const stats = {
    totalCounters: activeCodes.length,
    activeGuards: attendanceRecords.filter(r => 
      new Date(r.timestamp).toDateString() === new Date().toDateString()
    ).length,
    todayCheckIns: attendanceRecords.filter(r => 
      new Date(r.timestamp).toDateString() === new Date().toDateString()
    ).length,
    activeCodes: activeCodes.filter(c => c.status === 'active').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Captain Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => navigate('/attendance')}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Reports
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/counters')}
              >
                <Users className="w-4 h-4 mr-2" />
                Counters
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

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <StatsOverview stats={stats} />
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          {/* Code Generator */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <CodeGenerator onGenerate={handleGenerateCode} />
          </motion.div>

          {/* Active Codes */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <ActiveCodes 
              codes={activeCodes} 
              onRevoke={handleRevokeCode}
            />
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Check-Ins
              </CardTitle>
              <CardDescription>Latest attendance records from all counters</CardDescription>
            </CardHeader>
            <CardContent>
              {attendanceRecords.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No check-ins yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {attendanceRecords.slice(0, 5).reverse().map((record, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{record.guardName}</p>
                          <p className="text-sm text-muted-foreground">{record.counterName}</p>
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

export default CaptainDashboard;