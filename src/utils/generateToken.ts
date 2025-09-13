const generateToken = (tokenLength: number) => {
  const symbols = "123456789ABCDEFGHIJKLMNOPQRSTVWXYZ";
  const token = [];

  for (let i = 0; i < tokenLength; i++) {
    const randomIndex = Number((Math.random() * symbols.length).toFixed());
    token.push(symbols[randomIndex]);
  }

  return token.join("");
};

export default generateToken;
