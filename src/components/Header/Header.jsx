import s from './Header.module.css';
import{Row,Col} from 'react-bootstrap';


function Header(){
    return(
        <Row>
           <Col>
            
             <div className={s.root}><i>Todo List </i></div>
        </Col>
        </Row>
    )
}

export default Header;