// src/components/VisionSection.tsx - Scroll-linked Text Reveal
import React, { useRef } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';

const VisionSection: React.FC = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const text = "Since 2022, we've been building solutions designed to stay relevant—today, tomorrow, and beyond. We design, build, and secure digital systems that protect critical assets and support long-term business growth.";
    const words = text.split(" ");

    return (
        <Box 
            ref={sectionRef}
            sx={{ 
                py: 20, 
                backgroundColor: '#000000', 
                color: '#ffffff',
                minHeight: '60vh',
                display: 'flex',
                alignItems: 'center'
            }}
        >
            <Container maxWidth="md">
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {words.map((word, i) => {
                        const start = i / words.length;
                        const end = start + (1 / words.length);
                        // eslint-disable-next-line react-hooks/rules-of-hooks
                        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
                        
                        return (
                            <motion.span
                                key={i}
                                style={{ 
                                    opacity,
                                    marginRight: '12px',
                                    marginBottom: '8px',
                                    display: 'inline-block'
                                }}
                            >
                                <Typography 
                                    variant="h3" 
                                    sx={{ 
                                        fontWeight: 800,
                                        fontSize: { xs: '1.5rem', md: '2.5rem' },
                                        letterSpacing: '-0.02em',
                                        lineHeight: 1.2
                                    }}
                                >
                                    {word}
                                </Typography>
                            </motion.span>
                        );
                    })}
                </Box>
            </Container>
        </Box>
    );
};

export default VisionSection;
