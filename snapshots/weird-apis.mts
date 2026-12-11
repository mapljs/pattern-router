let _,
  match0 = /^\/users(?:\/admin\/.*()|(?:\/(?:[0-9]+))?())$/;
export default (req: Request) => {
  let isHead = false,
    path = new URL(req.url).pathname;
  switch (req.method) {
    case "HEAD": {
      isHead = true;
    }
    case "GET":
      switch (path) {
        default: {
          let match = match0.exec(path);
          if (match !== null) {
            if (match[1] === "") {
              return isHead ? "" : "GET /users/admin/*";
            } else if (match[2] === "") {
              return isHead ? "" : "GET /users/([0-9]+)?";
            }
          }
        }
      }
      break;
  }
};
