interface UserProfile {
  id: number;
  username: string;
}

const getUser = async (id: number): Promise<UserProfile> => {
  const response = await fetch(`https://api.mysite.com/users/${id}`);
  const data: UserProfile = await response.json();
  return data;
};
