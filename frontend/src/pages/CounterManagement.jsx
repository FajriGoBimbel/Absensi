import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Store, Plus, Edit, Trash2, ArrowLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const CounterManagement = ({ onLogout }) => {
  const navigate = useNavigate();
  const [counters, setCounters] = useState([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editingCounter, setEditingCounter] = useState(null);
  const [formData, setFormData] = useState({ name: '', location: '' });

  useEffect(() => {
    const savedCounters = JSON.parse(localStorage.getItem('counters') || '[]');
    setCounters(savedCounters);
  }, []);

  const handleSaveCounter = () => {
    if (!formData.name.trim() || !formData.location.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    let updatedCounters;
    if (editingCounter) {
      updatedCounters = counters.map(c => 
        c.id === editingCounter.id ? { ...editingCounter, ...formData } : c
      );
      toast.success('Counter updated successfully');
    } else {
      const newCounter = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString()
      };
      updatedCounters = [...counters, newCounter];
      toast.success('Counter added successfully');
    }

    setCounters(updatedCounters);
    localStorage.setItem('counters', JSON.stringify(updatedCounters));
    setShowDialog(false);
    setEditingCounter(null);
    setFormData({ name: '', location: '' });
  };

  const handleDeleteCounter = (id) => {
    const updatedCounters = counters.filter(c => c.id !== id);
    setCounters(updatedCounters);
    localStorage.setItem('counters', JSON.stringify(updatedCounters));
    toast.success('Counter deleted successfully');
  };

  const handleEdit = (counter) => {
    setEditingCounter(counter);
    setFormData({ name: counter.name, location: counter.location });
    setShowDialog(true);
  };

  const handleAddNew = () => {
    setEditingCounter(null);
    setFormData({ name: '', location: '' });
    setShowDialog(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/captain')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Counter Management</h1>
                <p className="text-sm text-muted-foreground">Add and manage your counters</p>
              </div>
            </div>
            <Button onClick={handleAddNew}>
              <Plus className="w-4 h-4 mr-2" />
              Add Counter
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardDescription>Total Counters</CardDescription>
              <CardTitle className="text-3xl">{counters.length}</CardTitle>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Counters Grid */}
        {counters.length === 0 ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <Store className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">No counters yet</p>
                <p className="text-sm mb-6">Add your first counter to get started</p>
                <Button onClick={handleAddNew}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Counter
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {counters.map((counter, index) => (
              <motion.div
                key={counter.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                        <Store className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <CardTitle className="text-xl">{counter.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {counter.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleEdit(counter)}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-destructive hover:bg-destructive/10"
                        onClick={() => handleDeleteCounter(counter.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCounter ? 'Edit Counter' : 'Add New Counter'}
            </DialogTitle>
            <DialogDescription>
              {editingCounter ? 'Update counter information' : 'Create a new counter location'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="name">Counter Name</Label>
              <Input
                id="name"
                placeholder="e.g., Main Counter, Counter A"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., First Floor, Building A"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveCounter}>
              {editingCounter ? 'Update' : 'Add'} Counter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CounterManagement;