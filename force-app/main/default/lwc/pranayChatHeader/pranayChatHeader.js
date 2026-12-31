import { LightningElement, api } from 'lwc';
import { assignMessagingEventHandler, dispatchMessagingEvent, MESSAGING_EVENT } from 'lightningsnapin/eventStore';

export default class PranayChatHeader extends LightningElement {
  @api configuration;
  @api conversationStatus;
  showBack = false;

  connectedCallback() {
    assignMessagingEventHandler(MESSAGING_EVENT.TOGGLE_BACK_BUTTON, data => {
      this.showBack = data.showBackButton;
    });
  }

  get active() {
    return this.conversationStatus === 'OPEN';
  }

  endChat() {
    if (this.configuration?.embeddedServiceMessagingChannel?.authMode === 'Auth') {
      this.configuration.util.endSession();
    } else {
      dispatchMessagingEvent(MESSAGING_EVENT.CLOSE_CONVERSATION, {});
    }
  }

  minimize() {
    dispatchMessagingEvent(MESSAGING_EVENT.MINIMIZE_BUTTON_CLICK, {});
  }

  close() {
    dispatchMessagingEvent(MESSAGING_EVENT.CLOSE_CONTAINER, {});
  }

  back() {
    dispatchMessagingEvent(MESSAGING_EVENT.BACK_BUTTON_CLICK, {});
  }
}
