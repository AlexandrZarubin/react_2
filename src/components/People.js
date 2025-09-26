import './People.css';
import male from './icons/male.png';
import female from './icons/female.png';


function People(props)
{
    return(
        <div className="people-grid">
        
        {/* <div className='card'>
          <img src={props.human.photo} alt="Photo" />
           <div className='name'>{props.human.name}{props.human.surname}</div>
          <div className='age'>{props.human.age}</div> 
         </div> */}
        
        
        
        {

            Object.keys(props.db).map(element=>{
                return (
                    <div className='card' >
                        <img src={props.db[element].photo} alt="Photo" />

                        <div className='name'>
                            {props.db[element].name}{props.db[element].surname}
                        </div>

                        <div className='age'>
                            Age: {props.db[element].age}
                        </div>

                        <div className='gender'>
                            <img 
                            src={props.db[element].pol==='male' ? male:female}
                            alt={props.db[element].pol} />
                        </div>

                    </div>
                )
            }
        )
    }
        
            
        </div> 
    )
};

export default People;