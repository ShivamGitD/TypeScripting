interface Box<T> {
  content: T;
}

const stringBox: Box<string> = {
  content: "hello",
};
