import { Component } from '@angular/core';
import { RmCopilotConfig, RmCopilotModule } from 'rm-copilot-chat';

@Component({
  selector: 'app-root',
  imports: [RmCopilotModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /**
   * Component init
   *
   * @memberof AppComponent
   */
  get copilotConfig(): RmCopilotConfig {
    return {
      baseUrl: '',
      agentKey: '',
      user: 'mestre',
      context: {},
      temperature: 0.2,
      maxOutputTokens: 2000,
      typeAI: '',
      projectKey: '',
      authToken: { access_token: '', token_type: '' }
    };
  }
}
