import { Request, InstaRequest } from "./axios";

export const APIFetcher = (url: string) => Request.get(url).then((r) => r.data);

export const InstaImageFetcher = (userName: string) =>
  InstaRequest.get(`${userName}/?__a=1`).then((r) => r.data);
