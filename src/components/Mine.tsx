import React, { CSSProperties } from 'react';
import mineImage from './mine-icon.png'; 

interface MineProps {
  size?: number;
}

const Mine: React.FC<MineProps> = ({ size = 24 }) => {
  const styles: Record<string, CSSProperties> = {
    container: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'contain' as 'contain'
    }
  };

  return (
    <div style={styles.container}>
      <img 
        src={mineImage} 
        alt="Mina" 
        style={styles.image}
      />
    </div>
  );
};

export default Mine;