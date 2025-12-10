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
    <Box
      ref={scrollRef}
      sx={{
        flex: 1,
        // Remove border and background to make it look like floating bubbles on the panel
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2, // More gap between messages
        pr: 1 // Padding for scrollbar
      }}
    >
      {transcript.length === 0 ? (
        <Typography
          variant="body2"
          sx={{ textAlign: 'center', py: 4, color: 'grey.700' }}
        >
          No messages yet. Connect to start the conversation.
        </Typography>
      ) : (
        transcript.map((entry: TranscriptEntryType) => (
          <TranscriptEntry key={entry.id} entry={entry} />
        ))
      )}
    </Box>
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
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
        <Typography variant="caption" sx={{ color: 'grey.500', fontWeight: 600, mr: 1 }}>
          {isUser ? 'You' : 'Assistant'}
        </Typography>
      </Box>
      <Box
        sx={{
          maxWidth: '85%',
          p: 1.5,
          borderRadius: 2,
          // Dark Theme Colors
          bgcolor: isUser ? '#1976d2' : '#2a2e35',
          color: isUser ? 'white' : 'grey.300',
          border: '1px solid',
          borderColor: isUser ? '#1976d2' : '#3f444d',
        }}
      >
        <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
          {entry.text}
        </Typography>
      </Box>
    </Box>
  );
}