import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TeacherNotes = ({ existingNotes }) => {
  const [notes, setNotes] = useState(existingNotes);
  const [newNote, setNewNote] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddNote = () => {
    if (newNote?.trim()) {
      const note = {
        id: Date.now(),
        content: newNote,
        timestamp: new Date()?.toISOString(),
        author: 'Current Teacher'
      };
      setNotes([note, ...notes]);
      setNewNote('');
      setIsAdding(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 md:gap-4 mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
            <Icon name="FileText" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
              Teacher Notes
            </h2>
            <p className="text-sm md:text-base text-muted-foreground font-caption">
              Track observations and interventions
            </p>
          </div>
        </div>
        <Button 
          variant="default" 
          size="sm" 
          iconName="Plus" 
          iconPosition="left"
          onClick={() => setIsAdding(!isAdding)}
        >
          Add Note
        </Button>
      </div>
      {isAdding && (
        <div className="bg-muted/20 rounded-lg p-4 md:p-6 border border-primary/10 mb-4 md:mb-6">
          <Input
            label="New Note"
            type="text"
            placeholder="Enter your observation or note..."
            value={newNote}
            onChange={(e) => setNewNote(e?.target?.value)}
            description="Document important observations, interventions, or follow-up actions"
            className="mb-4"
          />
          <div className="flex gap-2 md:gap-3">
            <Button variant="default" size="sm" onClick={handleAddNote} iconName="Save" iconPosition="left">
              Save Note
            </Button>
            <Button variant="outline" size="sm" onClick={() => { setIsAdding(false); setNewNote(''); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      <div className="space-y-3 md:space-y-4">
        {notes?.length === 0 ? (
          <div className="bg-muted/10 rounded-lg p-6 md:p-8 text-center">
            <Icon name="FileText" size={40} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
            <p className="text-sm md:text-base text-muted-foreground font-caption">
              No notes yet. Add your first observation to start tracking this student's progress.
            </p>
          </div>
        ) : (
          notes?.map((note) => (
            <div key={note?.id} className="bg-muted/20 rounded-lg p-4 md:p-6 border border-primary/10">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon name="User" size={14} color="var(--color-primary)" />
                  </div>
                  <span className="text-sm md:text-base font-caption font-semibold text-foreground">
                    {note?.author}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-xs md:text-sm font-caption text-muted-foreground whitespace-nowrap">
                    {formatDate(note?.timestamp)}
                  </span>
                </div>
              </div>
              <p className="text-sm md:text-base text-foreground/90 font-caption leading-relaxed">
                {note?.content}
              </p>
            </div>
          ))
        )}
      </div>
      <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-2 md:gap-3">
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left" className="flex-1">
          Export Notes
        </Button>
        <Button variant="outline" size="sm" iconName="Printer" iconPosition="left" className="flex-1">
          Print Report
        </Button>
      </div>
    </div>
  );
};

export default TeacherNotes;