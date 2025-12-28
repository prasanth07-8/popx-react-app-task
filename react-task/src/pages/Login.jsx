import Button from "../components/Button";
import Input from "../components/Input";

const Login = () => {
  return (
    <div className="screen screen-top">
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <Input label="Email Address" placeholder="Enter email address" />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
      />

      <Button text="Login" disabled />
    </div>
  );
};

export default Login;
