import 'bootstrap/dist/css/bootstrap.min.css';
import { Component, useState } from 'react';

import {
    Card, CardBody, CardTitle, CardText, CardSubtitle, ListGroupItem, Alert, Input, Button, Modal, ModalFooter, ModalHeader, ModalBody
} from 'reactstrap';

const DIFICULTADES = [
    { display: "Faltas de asistencia o puntualidad.", respuesta: "Se observa en el alumno falta de puntualidad [y/o asistencia] lo cual impide seguir el curso de las clases de forma plena. Rogamos su apoyo desde casa para corregir esta situación lo antes posible.", checked: false },
    { display: "Actitud", respuesta: "El alumno tiene potencial de sobra para sacar esta asignatura adelante, pero la actitud y la falta de constancia le están frenando. Si se comprometes a acudir a clase con otra disposición, prestar atención y cumplir con lo esperado, es seguro de que las notas van a mejorar.", checked: false },
    { display: "Implicación.", respuesta: "El alumno tiene capacidad de sobra para obtener muy buenos resultados en la asignatura, pero necesita involucrarse más en el día a día. Si aumenta su participación y lleva el trabajo al día, sus notas mejorarán notablemente.", checked: false },
    { display: "Hábitos y técnicas de estudio", respuesta: "El alumno tiene capacidad de sobra para obtener muy buenos resultados en la asignatura, pero necesita mejorar sus hábitos de estudio. Si organiza mejor su tiempo y aplica técnicas de trabajo más eficaces en casa, sus notas mejorarán notablemente.", checked: false },
    { display: "Competencias básicas / instrumentales: Problemas de comprensión lectora, expresión escrita/oral, razonamiento lógico-matemático.", respuesta: "El alumno necesita reforzar algunas competencias básicas como [la comprensión lectora / la expresión escrita y oral / el razonamiento lógico-matemático]. Con práctica guiada y trabajo constante en estas destrezas, su rendimiento en la asignatura mejorará notablemente.", checked: false },
    { display: "Falta de base previa.", respuesta: "El alumno parte con una falta de base previa que le dificulta seguir algunos contenidos nuevos. Con un poco de repaso de los conceptos fundamentales y constancia en el trabajo diario, logrará ponerse al día y mejorar sus notas.", checked: false },
    { display: "Atención: Habla demasiado, distracción frecuente", respuesta: "Actualmente, el rendimiento se ve afectado por su falta de concentración y por hablar en exceso durante las sesiones. Es necesario que mejore su autocontrol y mantenga una escucha activa para no perder el hilo de la materia y subir sus calificaciones.", checked: false },
    { display: "Ritmo: ritmo lento de ejecución, dificultad para seguir instrucciones.", respuesta: "El alumno aunque presenta un ritmo de ejecución algo lento y en ocasiones le cuesta seguir las instrucciones paso a paso. Con pautas claras, algo más de práctica y ganando seguridad en sí mismo, logrará agilizar su trabajo y mejorar sus resultados.", checked: false },
    { display: "Seguimiento de procedimientos: Dificultad para seguir guiones de prácticas o protocolos técnicos paso a paso sin saltarse fases.", respuesta: "El alumno tiende a precipitarse y le cuesta seguir los guiones o protocolos técnicos paso a paso sin saltarse fases. Si trabaja con mayor calma, verifica cada etapa antes de avanzar y respeta la secuencia establecida, sus resultados mejorarán notablemente.", checked: false },
    { display: "Resolución de problemas (Troubleshooting): Bloqueo ante fallos imprevistos; no aplica un método lógico de descarte y busca directamente la solución del docente o en la IA.", respuesta: "El alumno realiza las tareas pero tiende a bloquearse ante fallos imprevistos y recurre enseguida al docente o a la IA antes de analizar el error por su cuenta. Si desarrolla un método lógico de descarte y confía más en su propio criterio diagnóstico, ganará mucha autonomía y mejorará sus resultados.", checked: false }
];

const Formulario = (props) => {

    const [alumnos, setAlumnos] = useState("");
    const [asignaturas, setAsignaturas] = useState('');
    const [mensaje, setMensaje] = useState(
        "Cumplimente correctamente los campos anteriores"
    );

    const validar = (alumnosActuales, asignaturasActuales) => {
        if (alumnosActuales.trim() === "" || asignaturasActuales.trim() === "") {
            setMensaje("Cumplimente correctamente los campos anteriores");
            return;
        }

        try {
            JSON.parse(alumnosActuales);
        } catch {
            setMensaje("Formato de alumnos incorrecto");
            return;
        }

        try {
            JSON.parse(asignaturasActuales);
        } catch {
            setMensaje("Formato de asignaturas incorrecto");
            return;
        }

        setMensaje(undefined);
    }

    const handleChange = (event) => {

        if (event.target.name === "alumnos") {
            setAlumnos(event.target.value);
            validar(event.target.value, asignaturas);
        }

        if (event.target.name === "asignaturas") {
            setAsignaturas(event.target.value);
            validar(alumnos, event.target.value);
        }
    }

    const mostrarVentanaCuestionario = () => {
        props.setFormulario(
            JSON.parse(alumnos),
            JSON.parse(asignaturas)
        );
    }

    return (
        <div>
            <Modal isOpen={props.mostrar}>
                <ModalHeader>
                    ALUMNOS Y ASIGNATURAS
                </ModalHeader>

                <form>
                    <ModalBody>

                        <h3>ALUMNOS:</h3>
                        <Input type="textarea" name="alumnos" onChange={(e) => handleChange(e)} placeholder='["alumno1", "alumno2", "alumno3"]' required />

                        <h3>ASIGNATURAS:</h3>
                        <Input type="textarea" name="asignaturas" onChange={(e) => handleChange(e)} placeholder='["asignatura1", "asignatura2"]' required />

                    </ModalBody>

                    <ModalFooter>
                        {mensaje ?
                            <Alert color="danger">{mensaje}</Alert>
                            :
                            <Button type="button" color="primary" onClick={() => mostrarVentanaCuestionario()}>
                                GENERAR CUESTIONARIOS
                            </Button>
                        }
                    </ModalFooter>
                </form>
            </Modal>
        </div>

    )
}


const Cuestionario = (props) => {
    let lista = props.cuestionario.map((a, i) =>

        <Alumno key={i} alumkey={i} nombre={a.alumno} asignaturas={a.asignaturas}
            updateCuestionario={(alu, asig, dif) =>
                props.updateCuestionario(alu, asig, dif)
            }
        />

    );

    return (
        <>
            <h1>CUESTIONARIO</h1>
            {lista}
        </>
    )
}


const Alumno = (props) => {
    let lista = props.asignaturas.map((asig, i) =>
        <Asignatura key={i} alumkey={props.alumkey} asigkey={i} nombre={asig.asignatura} dificultades={asig.dificultades} 
        updateCuestionario={(alu, asig, dif) => props.updateCuestionario(alu, asig, dif)} />
    );

    return (
        <>
            <h3>{props.nombre}</h3>
            {lista}
        </>
    )
}


const Asignatura = (props) => {
    let lista = props.dificultades.map((d, i) =>
        <ListGroupItem key={i} tag="div">
            <label>
                <Input type="checkbox" checked={d.checked} onChange={() => props.updateCuestionario(props.alumkey, props.asigkey, i)} />
                {d.display}
            </label>
        </ListGroupItem>
    );

    return (
        <Card style={{ width: '18rem' }}>
            <CardBody>
                <CardTitle tag="h5">
                    {props.nombre}
                </CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                    {props.nombre}
                </CardSubtitle>
            </CardBody>

            <CardBody>
                <CardText tag="div">
                    {lista}
                </CardText>
            </CardBody>
        </Card>
    )
}

class App extends Component {
    constructor(props) {
        super(props)

        this.state = {
            displayFormulario: true,
            informe: false,
            alumnos: undefined,
            asignaturas: undefined,
            cuestionario: [],
        }
    }

    setFormulario(alu, asig) {
        let datos = alu.map(al => {
            let alumno = { alumno: al };
            alumno.asignaturas = asig.map(a => {
                return {
                    asignatura: a,

                    dificultades: DIFICULTADES.map(d => ({
                        display: d.display,
                        respuesta: d.respuesta,
                        checked: false
                    }))
                }
            });

            return alumno;
        });

        console.log(datos);

        this.setState({
            alumnos: alu,
            asignaturas: asig,
            cuestionario: datos,
            displayFormulario: false
        })
    }


    updateCuestionario(alu, asig, dif) {
        this.setState(estadoAnterior => {
            let c = estadoAnterior.cuestionario;
            c[alu].asignaturas[asig].dificultades[dif].checked = !c[alu].asignaturas[asig].dificultades[dif].checked;

            return {
                cuestionario: c
            };

        }, () => {
            console.log(this.state.cuestionario);
        });
    }


    render() {
        let mostrarComponentes = this.state.displayFormulario ?
            <Formulario mostrar={this.state.displayFormulario} setFormulario={(alu, asig) => this.setFormulario(alu, asig)} />
            :
            <Cuestionario cuestionario={this.state.cuestionario} updateCuestionario={(alu, asig, dif) => this.updateCuestionario(alu, asig, dif)} />

        return (
            <div className="App">
                {mostrarComponentes}
            </div>
        );
    }
}

export default App;