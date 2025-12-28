const Profile = () => {
  return (
    <div className="screen">
      <h3>Account Settings</h3>

      <div className="profile-card">
        <img src="https://i.pravatar.cc/100" alt="user" />
        <div>
          <strong>Marry Doe</strong>
          <p>Marry@Gmail.Com</p>
        </div>
      </div>

      <p className="bio">
        Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr.
      </p>
    </div>
  );
};

export default Profile;
