interface BlogPost {
  title: string;
  tags: string[];
  likes?: number;
}
const formatPost = (post: BlogPost): string => {
  let output: string = post.title;
  if (post.likes) {
    output += ` has ${post.likes} likes`;
  }
  return output;
};

let post: BlogPost = {
  title: "Storm",
  tags: [],
  likes: 21,
};

console.log(formatPost(post));
