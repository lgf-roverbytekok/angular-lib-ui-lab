How to use the Syncfusion theme in the consuming app

1. Install the library and Syncfusion packages:
   npm install @lgf-roverbytekok/ui @syncfusion/ej2-angular-buttons @syncfusion/ej2-base

2. Register Syncfusion license in main.ts:
   import { registerLicense } from '@syncfusion/ej2-base';
   registerLicense(process.env['SYNCFUSION_LICENSE_KEY'] || '<YOUR_LICENSE_KEY>');

3. Include CSS in angular.json or styles.scss:
   @import "~@lgf-roverbytekok/ui/src/lib/theme/tokens/variables.css";
   @import "~@lgf-roverbytekok/ui/src/lib/theme/custom-syncfusion.css";

4. Import Syncfusion modules and wrappers:
   import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
   import { SfButtonModule } from '@lgf-roverbytekok/ui';
