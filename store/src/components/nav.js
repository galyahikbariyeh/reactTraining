// class component:معموله كهيكل خاص بالكلاس و بطلت تستخدك
// functional component:
// export defult function:ممكن استدعي هاد الفنكشن باي مكان
// 
import '../Css/nav.css'
import { Link } from 'react-router-dom';
function Nav(){
    return(
        <div id='nav'>
            <ul>
                <li><Link to={'/'}>Home</Link></li>
                <li><Link to={'/prod'}>Product</Link></li>
                <li><Link to={'/a'}>About</Link></li>
                 <li><Link to={'/c'}>Contact</Link></li>
                  <li><Link to={'/p'}>Prod</Link></li>
            </ul>
        </div>
    )
}
export default Nav;