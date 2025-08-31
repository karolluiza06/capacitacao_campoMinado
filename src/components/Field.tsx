import React, { CSSProperties } from 'react';
import { params } from '../params';
import Mine from './Mine';
import Flag from './Flag';

interface FieldProps {
  mined?: boolean;
  opened?: boolean;
  nearMines?: number;
  exploded?: boolean;
  flagged?: boolean;
  children?: React.ReactNode;
  onOpen?: () => void;
  onSelect?: () => void;
}

const Field: React.FC<FieldProps> = (props) => {
  const { mined, opened, nearMines, exploded, flagged, onOpen, onSelect } = props;
  
  const styles: Record<string, CSSProperties> = {
    field: {
      height: params.blockSize,
      width: params.blockSize,
      borderWidth: params.border,
      borderStyle: 'solid',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 1,
      boxSizing: 'border-box',
      cursor: 'pointer',
      userSelect: 'none'
    },
    regular: {
      backgroundColor: '#999',
      borderLeftColor: '#CCC',
      borderTopColor: '#CCC',
      borderRightColor: '#333',
      borderBottomColor: '#333',
    },
    opened: {
      backgroundColor: '#999',
      borderColor: '#777',
    },
    exploded: {
      backgroundColor: 'red',
      borderColor: 'red',
    },
    flagged: {
      backgroundColor: '#999',
      borderLeftColor: '#CCC',
      borderTopColor: '#CCC',
      borderRightColor: '#333',
      borderBottomColor: '#333',
    },
    label: {
      fontWeight: 'bold',
      fontSize: params.fontSize,
    }
  };

  const styleField: CSSProperties[] = [styles.field];
  
  if (exploded) {
    styleField.push(styles.exploded);
  } else if (opened) {
    styleField.push(styles.opened);
  } else if (flagged) {
    styleField.push(styles.flagged);
  } else {
    styleField.push(styles.regular);
  }

  const combinedStyle = styleField.reduce((merged, style) => ({ ...merged, ...style }), {});

  // Determinar a cor baseada no número de minas próximas
  let color = '';
  if (nearMines && nearMines > 0) {
    if (nearMines === 1) color = '#2A28D7';
    else if (nearMines === 2) color = '#2B520F';
    else if (nearMines > 2 && nearMines < 6) color = '#F9060A';
    else if (nearMines >= 6) color = '#F221A9';
  }

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelect) {
      onSelect();
    }
  };

  return (
    <div 
      style={combinedStyle}
      onClick={onOpen}
      onContextMenu={handleContextMenu}
    >
      {!mined && opened && nearMines && nearMines > 0 && (
        <span style={{ ...styles.label, color }}>
          {nearMines}
        </span>
      )}
      {mined && opened && <Mine />}
      {flagged && !opened && <Flag />}
    </div>
  );
};

export default Field;