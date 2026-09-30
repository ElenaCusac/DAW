import 'bootstrap/dist/css/bootstrap.min.css';
import { Component } from 'react';
import { Button } from 'reactstrap';

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {
            matriz: Array(8).fill(null).map((fila, i) =>
                Array(8).fill(null).map((columna, j) => {
                    if ((i + j) % 2 === 0) {
                        return "outline-secondary";
                    } else if (i >= 5) {
                        return "success";
                    } else {
                        return "secondary";
                    }
                })
            ),
        }
    };

    render() {
        return (
            <div>
                <Button color="secondary">Jugar</Button>
                {
                    this.state.matriz.map((fila, i) => {
                        return (
                            <div key={i}>
                                {
                                    fila.map((color, j) => {
                                        return (<Button key={j} color={color}/>)
                                    })
                                }
                            </div>
                        )
                    })
                }
            </div>
        )
    }
}

export default App;