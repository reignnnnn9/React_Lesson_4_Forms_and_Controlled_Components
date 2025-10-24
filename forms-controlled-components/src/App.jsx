import ControlledInput from './components/ControlledInput'
import ValidatedForm from './components/UserForm/ValidatedForm';
import DynamicForm from './components/DynamicForm';
import ContactList from './components/ContactList';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import ContactView from './views/ContactView';

function App() {

  return (
    <div className='App'>
      <div className='row'>
        <div className='col'>
          {/* <ControlledInput /> */}
          <ContactView />
        </div>

      </div>

      {/* <div className='row'>
        <div className="col">
          <DynamicForm />
        </div>
      </div> */}

      {/* <div className='row'>
        <div className="col">
          <ContactList />
        </div>
      </div> */}
    </div>
  )
}

export default App