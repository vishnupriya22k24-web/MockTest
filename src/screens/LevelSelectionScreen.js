import React from 'react';
import FeatureScreen from './FeatureScreen';

export default function LevelSelectionScreen(props) {
  return <FeatureScreen {...props} title="Level Selection" subtitle="Choose beginner, explorer or master mode." icon="⭐" accent="#FFF7D6" />;
}
