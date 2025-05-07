import Bcrypt from "bcryptjs";

const rounds = 10;

const encrypt = async (msg: string) => {
  const salt = await Bcrypt.genSalt(rounds);
  const hashed = await Bcrypt.hash(msg, salt);
  return hashed;
};
const decrypt = async (hash: string, check: string) => {
  return await Bcrypt.compare(check, hash);
};

const Hash = {
  encrypt,
  decrypt,
};

export default Hash;
