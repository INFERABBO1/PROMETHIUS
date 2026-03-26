'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface ProgressContextType {
  completedTopics: string[];
  toggleTopic: (topicId: string) => void;
  isTopicCompleted: (topicId: string) => boolean;
  getProgress: () => number;
  getTotalTopics: () => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedProgress = localStorage.getItem('lms-progress');
    if (savedProgress) {
      try {
        setCompletedTopics(JSON.parse(savedProgress));
      } catch (e) {
        console.error('Failed to load progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('lms-progress', JSON.stringify(completedTopics));
    }
  }, [completedTopics, isLoaded]);

  const toggleTopic = (topicId: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const isTopicCompleted = (topicId: string) => completedTopics.includes(topicId);

  // In a real app, we'd import the curriculum to get the total count
  // For now, let's just provide a way to calculate it
  const getProgress = () => {
    // This will be refined when used with actual curriculum data
    return completedTopics.length;
  };

  const getTotalTopics = () => {
    // This will be dynamically calculated based on curriculum data
    return 0;
  };

  return (
    <ProgressContext.Provider value={{ completedTopics, toggleTopic, isTopicCompleted, getProgress, getTotalTopics }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
