import 'bootstrap/dist/css/bootstrap.min.css'; 
import Navigation from "./components/Navigation";
import SignupForm from './pages/SignupForm';


function App() {
  return (
    <div className="App">
      <Navigation />
      <SignupForm />
    </div>
  );
}

export default App;
