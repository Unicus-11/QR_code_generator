
import inquirer from 'inquirer';
import  qr  from 'qr-image';
import { createWriteStream } from 'fs';
inquirer
  .prompt([
    {"message":"Enter the Url to change into qr-image",
      "name": "URL"
    }
  ])
  .then((answers) => {

   var qr_png = qr.image( answers.URL);
   qr_png.pipe (createWriteStream('qr_image1.png'));
   console.log("QR image saved successfully");
 })
  .catch((error) => {
    if (error.isTtyError) {
       "Prompt couldn't be rendered in the current environment";
    } else {
       "Something else went wrong";
    }
  });
 