import { Welcome } from './Welcome';
import { Button } from './Button';
import { Hello, HelloWithoutJsx } from './Hello';
import { UserProfile } from './UserProfile';
import { ContactForm } from './ContactForm';
import './App.css'
import { StyledForm } from './StyledForm';
import { CandidateProfile } from './CandidateProfile';
import { Product } from './Product';
import { Greeting } from './Greeting';
import { UserCard } from './UserCard';
import { CardWrapper } from './CardWrapper';
import { UserDetails } from './UserDetails';

function App() {

  return (
    <div>
      <UserDetails name="Bruce Wayne" isonline={true} />
      <UserDetails name="Clark kent" isonline={false} hideoffline={true} />
      <CardWrapper title="User Profile">
        <p>Bruce Wayne</p>
        <p>batman@jl.com</p>
        <button>Edit profile</button>
      </CardWrapper>
      <UserCard />
      <Greeting name='Bruce' message='Good morning'/>
      <Greeting name='Clark'/>
      <Greeting message='Welcome'/>
      <Greeting />
      <Product title="Gaming laptop" price={1299.99} instock={true} categories={["Electronics", "Computers", "Gaming"]} />
      <StyledForm />
      <ContactForm />
      <Hello />
      <UserProfile />
      <HelloWithoutJsx />
      <Welcome name="Bruce" alias="Batman" />
      <Welcome name="Clark" alias="Superman" />
      <Welcome name="Diana" alias="Wonder woman" />
      <CandidateProfile />
      <Button />
    </div>
  )
}

export default App
