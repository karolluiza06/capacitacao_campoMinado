import React from 'react';
import { Cell } from '../functions';
import Field from './Field';

interface MineFieldProps {
   board: Cell[][];
  onOpenField: (row: number, column: number) => void;
   onSelectField: (row: number, column: number) => void; 
}

const MineField: React.FC<MineFieldProps> = (props) => {
   const { board, onOpenField, onSelectField } = props;
   
  const rows = board.map((row, r) => {
  const columns = row.map((field, c) => {
   return (
     <Field 
       {...field} 
         key={c}
           onOpen={() => onOpenField(r, c)} 
           onSelect={() => onSelectField(r, c)}
       />
     );
     });
     return (
     <div key={r} style={{ display: 'flex', flexDirection: 'row' }}>
     {columns}
    </div>
   );
   });

return <div style={{ backgroundColor: '#EEE' }}>{rows}</div>;
};

export default MineField;