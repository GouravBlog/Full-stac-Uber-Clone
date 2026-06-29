const app = require("./app.js");
const port = process.env.PORT;





app.listen(port, () => {
    console.log(`server is run at port ${port}`);
});