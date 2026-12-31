import React from 'react';
import FeatureScreen from './FeatureScreen';

export default function ProgressScreen(props) {
  return <FeatureScreen {...props} title="My Progress" subtitle="Track every lesson, streak and milestone." icon="📈" accent="#DCF7E9" />;
}
