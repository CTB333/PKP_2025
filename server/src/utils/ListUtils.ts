function removeDuplicates<T>(arr: T[], key: keyof T) {
  const seen = new Set();
  return arr.filter((obj) => {
    const keyValue = key ? obj[key] : JSON.stringify(obj);
    return seen.has(keyValue) ? false : seen.add(keyValue);
  });
}

const ListUtils = {
  removeDuplicates,
};

export default ListUtils;
