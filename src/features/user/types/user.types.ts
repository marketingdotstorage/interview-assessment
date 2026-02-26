export interface UserName {
  title: string;
  first: string;
  last: string;
}

export interface UserPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface UserLocation {
  city: string;
  country: string;
}

export interface User {
  name: UserName;
  email: string;
  picture: UserPicture;
  location: UserLocation;
}

export interface UsersResponse {
  results: User[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}
