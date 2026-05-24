// src/components/FAQSection.tsx - Animated FAQ Section
import React from 'react';
import {
  Container,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { motion } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const faqItems: FAQItem[] = [
    {
      question: 'What is the setup process for new clients?',
      answer: 'Initial setup is quick and user-friendly. We begin with a discovery session to understand your requirements, followed by a tailored implementation plan. Most clients are fully onboarded within 2-3 weeks.',
    },
    {
      question: 'What are the subscription costs?',
      answer: 'We offer various pricing plans available, starting from basic packages for small businesses to enterprise solutions. All plans include ongoing support and regular security updates.',
    },
    {
      question: 'How does your cybersecurity protection work?',
      answer: 'Our cybersecurity services include continuous monitoring, threat detection, and regular security audits. We implement a multi-layered defense strategy that adapts to evolving threats.',
    },
    {
      question: 'Do you provide ongoing maintenance?',
      answer: 'Yes, all our solutions include ongoing maintenance, regular updates, and 24/7 monitoring. We ensure your systems remain secure and perform optimally at all times.',
    },
    {
      question: 'Can you integrate with existing systems?',
      answer: 'Absolutely. We specialize in seamless integration with existing infrastructure, whether it\'s legacy systems or modern cloud platforms. Our API-first approach ensures compatibility.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We work with clients across multiple regions and industries including technology, finance, healthcare, education, and manufacturing, delivering consistent, secure digital solutions regardless of location.',
    },
  ];

  return (
    <Box id="faq" sx={{ py: 15, backgroundColor: '#fcfcfd' }}>
      <Container maxWidth="lg">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Typography variant="h2" sx={{ mb: 10, textAlign: 'center', fontWeight: 800, letterSpacing: '-0.04em' }}>
            Explore Our FAQs
            </Typography>
        </motion.div>
        
        <Box sx={{ maxWidth: '850px', mx: 'auto' }}>
          {faqItems.map((item, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
            >
                <Accordion
                sx={{
                    mb: 2,
                    borderRadius: '24px !important',
                    border: '1px solid',
                    borderColor: 'rgba(0,0,0,0.06)',
                    boxShadow: 'none',
                    '&:before': {
                        display: 'none',
                    },
                    '&.Mui-expanded': {
                        borderColor: 'primary.main',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
                    }
                }}
                >
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main', fontSize: '1.8rem' }} />}
                    sx={{
                    py: 1.5,
                    px: 3,
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.01em', fontSize: '1.15rem' }}>
                    {item.question}
                    </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 4, pt: 0 }}>
                    <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, maxWidth: '90%' }}>
                    {item.answer}
                    </Typography>
                </AccordionDetails>
                </Accordion>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FAQSection;