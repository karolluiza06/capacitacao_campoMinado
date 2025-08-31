import React from 'react';

const Flag: React.FC = () => {
  return (
    <div style={styles.container}>
      <div style={styles.flagPole} />
      <div style={styles.flag} />
      <div style={styles.base1} />
      <div style={styles.base2} />
    </div>
  );
};

const styles = {
  container: {
    position: 'relative' as 'relative',
    height: '100%',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagPole: {
    position: 'absolute' as 'absolute',
    height: 20, 
    width: 4,  
    backgroundColor: '#222',
    right: 5, 
    bottom: 0,
  },
  flag: {
    position: 'absolute' as 'absolute',
    height: 8, 
    width: 12,  
    backgroundColor: '#F22',
    right: 9, 
    top: 2, // Ajuste feito aqui: O valor de 'top' foi reduzido
  },
  base1: {
    position: 'absolute' as 'absolute',
    height: 4,  
    width: 10,  
    backgroundColor: '#222',
    right: 3, 
    bottom: 4, 
  },
  base2: {
    position: 'absolute' as 'absolute',
    height: 4,  
    width: 18,  
   backgroundColor: '#222',
   right: 0, 
   bottom: 0, 
 },
};

export default Flag;