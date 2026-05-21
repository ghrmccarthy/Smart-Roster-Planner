const bcrypt = require("bcryptjs");
const User = require("../../src/models/User");

jest.setTimeout(30000); // 30 seconds for individual test timeouts

describe("User Model", () => {

  it("should hash the password before saving a new user", async () => {
    const userData = {
      email: "test_hash@example.com",
      password: "mysecretpassword",
      role: "Participant",
    };

    const user = new User(userData);
    await user.save();

    expect(user.password).not.toBe(userData.password);
    const isMatch = await bcrypt.compare(userData.password, user.password);
    expect(isMatch).toBe(true);
  });

  it("should not save a user without an email", async () => {
    const userData = {
      password: "mysecretpassword",
      role: "Participant",
    };

    await expect(new User(userData).save()).rejects.toThrow();
  });

  it("should not save a user without a password", async () => {
    const userData = {
      email: "test_no_password@example.com",
      role: "Participant",
    };

    await expect(new User(userData).save()).rejects.toThrow();
  });

  it("should not save a user with a duplicate email", async () => {
    const userData1 = {
      email: "duplicate_email@example.com",
      password: "password123",
      role: "Participant",
    };
    const userData2 = {
      email: "duplicate_email@example.com",
      password: "password456",
      role: "Participant",
    };

    await new User(userData1).save();
    await expect(new User(userData2).save()).rejects.toThrow();
  });
});
