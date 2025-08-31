import React, { Component } from 'react';
import { params } from "./params";
import MineField from './components/MineField'; 
import { createMinedBoard, Cell, cloneBoard, openField, hadExplosion, wonGame, showMines, invertFlag } from './functions'; 

interface AppState {
  board: Cell[][];
  won: boolean;
  lost: boolean;
}

class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = this.createState();
  }

  minesAmount = (): number => {
    const cols = params.getColumnsAmount();
    const rows = params.getRowsAmount();
    return Math.ceil(cols * rows * params.difficultLevel);
  }

  createState = (): AppState => {
    const cols = params.getColumnsAmount();
    const rows = params.getRowsAmount();
    return {
      board: createMinedBoard(rows, cols, this.minesAmount()),
      won: false,
      lost: false
    };
  }

  onOpenField = (row: number, column: number) => {
    const board = cloneBoard(this.state.board);
    openField(board, row, column);
    const lost = hadExplosion(board);
    const won = wonGame(board);
    
    if (lost) {
      showMines(board);
      alert('Perdeu! Tente novamente.');
    }
    
    if (won) {
      alert('Parabéns! Você venceu!');
    }
    
    this.setState({ board, lost, won });
  }
  onSelectField = (row: number, column: number) => {
    const board = cloneBoard(this.state.board);
    invertFlag(board, row, column);
    const won = wonGame(board);

    if (won) {
      alert('Parabéns! Você venceu!'); 
    }
    this.setState({ board, won });
  }

  render() {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Campo Minado</h1>
        </div>
        
        <div style={styles.gameContainer}>
          <div style={styles.board}>
            <MineField 
              board={this.state.board} 
              onOpenField={this.onOpenField} 
              onSelectField={this.onSelectField}
            />
          </div>
        </div>
        
        <div style={styles.messages}>
          {this.state.lost && <p style={styles.lostMessage}>Você perdeu! 😢</p>}
          {this.state.won && <p style={styles.wonMessage}>Você venceu! 🎉</p>}
        </div>
      </div>
    );
  }
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    height: '100vh', 
    width: '100vw', 
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#808080',
    margin: 0,
    boxSizing: 'border-box'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    flex: '0 0 auto' 
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#FFF',
    margin: '0 0 10px 0',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)'
  },
  gameContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: '1', 
    width: '100%'
  },
  board: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#AAA',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
  },
  messages: {
    marginTop: '20px',
    textAlign: 'center',
    flex: '0 0 auto'
  },
  lostMessage: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#d32f2f',
    margin: '10px 0',
    padding: '10px 20px',
    backgroundColor: '#ffebee',
    borderRadius: '5px',
    border: '2px solid #d32f2f'
  },
  wonMessage: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2e7d32',
    margin: '10px 0',
    padding: '10px 20px',
    backgroundColor: '#e8f5e8',
    borderRadius: '5px',
    border: '2px solid #2e7d32'
  }
};

export default App;