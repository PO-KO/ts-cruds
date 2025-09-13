export default (data: unknown, message: string, success = true) => {
  if (!data) {
    return {
      success,
      message,
    };
  }
  return {
    success,
    data,
    message,
  };
};
