import Button from "../components/Button";
import Input from "../components/Input";

const Signup = () => {
  return (
    <div className="screen screen-top">
      <h2 className="form-title">Create your PopX account</h2>


      <Input label="Full Name" placeholder="Marry Doe" />
      <Input label="Phone number" placeholder="Marry Doe" />
      <Input label="Email address" placeholder="Marry Doe" />
      <Input label="Password" type="password" placeholder="Marry Doe" />
      <Input label="Company name" placeholder="Marry Doe" />

      <div className="agency-section">
        <label className="agency-label">Are you an Agency?</label>

        <div className="agency-options">
          <label>
            <input type="radio" name="agency" defaultChecked /> Yes
          </label>

          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>
      </div>

      <Button text="Create Account" />
    </div>
  );
};

export default Signup;
