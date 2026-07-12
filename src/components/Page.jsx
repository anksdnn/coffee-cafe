function Page() {
  return (
    <>
      <div>
        <label>Name:</label>
        <input type="text" name="name" />

        <br /><br />

        <label>Email:</label>
        <input type="email" name="email" />

        <br /><br />

        <label>Password:</label>
        <input type="password" name="password" />

        <br /><br />

        <label>Contact No.:</label>
        <input type="text" name="contact" />

        <br /><br />

        <button type="submit">Register</button>
      </div>
    </>
  );
}

export default Page;
