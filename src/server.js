import "dotenv/config"
import { app } from "./app.js"
import connectToDB from "./config/database.js"




const PORT = process.env.PORT || 8000;

connectToDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is ACTUALLY running at ${PORT}`);
    });
})
