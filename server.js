import app from './src/app.js';
import connectDB from './src/config/database.js';

connectDB();
// app.get('/', (req, res) => {
//   res.send('Hello World!');
// }   );\

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});