import 'bootstrap/dist/css/bootstrap.min.css';
import { Component } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Row, Col, Button } from 'reactstrap';


const Final = (props) => {
    return (
        <div>
            <Modal isOpen={props.modal}>
                <ModalHeader>Mercata a Full</ModalHeader>
                <ModalBody>
                    Valgame dios, el mercata ya está lleno.
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={() => props.toggle()}>
                        Cerrarsus ya
                    </Button>{' '}
                </ModalFooter>
            </Modal>
        </div>
    );
}

const Botonera = (props) => {
    let lista = []
    for (let i = 0; i < props.listaBotones.length; i++) {
        for (let j = 0; j < props.listaBotones[i].length; j++) {
            lista.push(<Button color={props.listaBotones[i][j]} onClick={() => props.clica(i, j)} />)
        }
        lista.push(<br />)
    }

    return (
        <>{lista}</>
    )
}

const BotoneraPuestos = (props) => {

    return (
        <div>
            <Button color="success" outline={props.color == "success" ? false : true} onClick={() => props.clicaPuestos("success")}>Frutas y Verduras</Button>
            <br />

            <Button color="primary" outline={props.color == "primary" ? false : true} onClick={() => props.clicaPuestos("primary")}>Ropa</Button>
            <br />

            <Button color="warning" outline={props.color == "warning" ? false : true} onClick={() => props.clicaPuestos("warning")}>Artesanía</Button>
            <br />

            <Button color="danger" outline={props.color == "danger" ? false : true} onClick={() => props.clicaPuestos("danger")}>Cachibaches</Button>
            <br />

            <Button color="info" outline={props.color == "info" ? false : true} onClick={() => props.clicaPuestos("info")}>Cosas de casa</Button>
            <br />
        </div>
    )
}

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            listaBotones: JSON.parse(JSON.stringify(Array(5).fill(Array(5).fill("secondary")))),
            color: "secondary",
            modal: false,
        }
    }

    toggle() {
        this.setState({ modal: !this.state.modal })
    }

    clica(i, j) {
        let l = this.state.listaBotones
        l[i][j] = this.state.color
        this.setState({ listaBotones: l })
        this.comprobarCompleto(l)
    }

    clicaPuestos(color) {
        this.setState({ color: color })
    }

    comprobarCompleto(lista) {
        //console.log(lista)
        let completo = true
        lista.map(e =>
            e.map(c => {
                console.log(c)
                if (c == "secondary") completo = false;
            })
        )
        if (completo) this.toggle();

        /*
        let numBotones = this.state.listaBotones.length * this.state.listaBotones[0].length;
        let contador = 0;

        lista.map((fila, i) => {
            fila.map((color, j) => {
                if (color === "secondary") {
                    contador++;
                }
            })
        });

        if (numBotones == contador) {
            this.toggle();
        }
    */
    }

    render() {
        return (
            <div className="App">
                <h1>EL MERCATA DE CANCELADA</h1>
                <Row>
                    <Col>
                        <Botonera listaBotones={this.state.listaBotones} clica={(i, j) => this.clica(i, j)} />
                    </Col>
                    <Col>
                        {this.state.color}<br />
                        <BotoneraPuestos ccolor={this.state.color} licaPuestos={(color) => this.clicaPuestos(color)} />
                    </Col>
                </Row>
                <Final modal={this.state.modal} toggle={() => this.toggle()} />
            </div>
        );
    }
}
export default App;