import React, { useEffect, useRef } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { TranscriptEntry as TranscriptEntryType } from '../types';
import { useVapi } from '../hooks/useVapi';

export default function Transcript() {
  const { transcript } = useVapi();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new entries are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <Paper
      ref={scrollRef}
      sx={{
        flex: 1,
        p: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        maxHeight: '400px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      {transcript.length === 0 ? (
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ textAlign: 'center', py: 2 }}
        >
          No messages yet. Connect to start the conversation.
        </Typography>
      ) : (
        transcript.map((entry: TranscriptEntryType) => (
          <TranscriptEntry key={entry.id} entry={entry} />
        ))
      )}
    </Paper>
  );
}

interface TranscriptEntryProps {
  entry: TranscriptEntryType;
}

function TranscriptEntry({ entry }: TranscriptEntryProps) {
  const isUser = entry.role === 'user';
  
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isUser ? 'flex-end' : 'flex-start',
        mb: 1,
      }}
    >
      <Box
        sx={{
          maxWidth: '80%',
          p: 1.5,
          borderRadius: 2,
          backgroundColor: isUser ? 'primary.main' : 'background.paper',
          color: isUser ? 'primary.contrastText' : 'text.primary',
          border: isUser ? 'none' : '1px solid',
          borderColor: isUser ? 'transparent' : 'divider',
        }}
      >
        <Typography 
          variant="caption" 
          sx={{ 
            fontWeight: 600,
            color: isUser ? 'inherit' : 'text.secondary',
            display: 'block',
            mb: 0.5,
          }}
        >
          {isUser ? 'You' : 'Oliver'}:
        </Typography>
        <Typography variant="body2">
          {entry.text}
        </Typography>
      </Box>
    </Box>
  );
}