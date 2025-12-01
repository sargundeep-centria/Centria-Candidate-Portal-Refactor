import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, Link, Checkbox, FormControlLabel } from '@mui/material';
import { DeckStep } from '../types';

interface SlideContentProps {
  step: DeckStep;
  onAcknowledgmentChange?: (checked: boolean) => void;
  acknowledgmentChecked?: boolean;
}

export default function SlideContent({ 
  step, 
  onAcknowledgmentChange,
  acknowledgmentChecked = false 
}: SlideContentProps) {
  const contentLines = step.content.split('\n').filter(line => line.trim());
  const isList = step.content.includes('•') || step.content.includes('-');

  return (
    <Box sx={{ p: 3, height: '100%', overflow: 'auto' }}>
      <Typography variant="h4" component="h2" gutterBottom>
        {step.title}
      </Typography>
      
      {isList ? (
        <List>
          {contentLines.map((line, index) => {
            const cleanLine = line.replace(/^[•-]\s*/, '').trim();
            return (
              <ListItem key={index} disablePadding>
                <ListItemText 
                  primary={cleanLine}
                  sx={{ color: 'text.primary' }}
                />
              </ListItem>
            );
          })}
        </List>
      ) : (
        <Typography variant="body1" paragraph>
          {step.content}
        </Typography>
      )}

      {step.links && step.links.length > 0 && (
        <Box sx={{ mt: 2 }}>
          {step.links.map((link, index) => (
            <Link
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                display: 'block',
                mb: 1,
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              {link.text}
            </Link>
          ))}
        </Box>
      )}

      {step.requiresAcknowledgment && onAcknowledgmentChange && (
        <Box sx={{ mt: 3 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={acknowledgmentChecked}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onAcknowledgmentChange(e.target.checked)}
                color="primary"
              />
            }
            label="I acknowledge I've reviewed the USCIS acceptable documents resource."
            sx={{ color: 'text.secondary' }}
          />
        </Box>
      )}

      {step.content.includes('Compliance note') && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          Compliance note: Please listen to the full presentation before interacting.
        </Typography>
      )}
    </Box>
  );
}