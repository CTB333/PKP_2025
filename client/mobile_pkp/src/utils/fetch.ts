const postForm = (data: any) => ({
  method: 'POST',
  body: data,
  headers: {
    'Content-Type': 'multipart/form-data',
    Accept: 'application/json',
  },
});

const postBody = (data: any) => ({
  method: 'POST',
  body: JSON.stringify(data),
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const FetchUtils = {
  postForm,
  postBody,
};

export default FetchUtils;
