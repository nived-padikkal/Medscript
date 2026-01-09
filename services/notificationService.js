
const ACCOUNT_SID = "AC4780ad7ddb0db26022ecf1c6d4e276b9";
const AUTH_TOKEN = "8e209309fdde4e5ed391ad64cbb29514";
const FROM_NUMBER = "+15707125045";

/**
 * Initiates a voice call via Twilio for when an order is Ready for pickup.
 */
export const triggerOrderReadyCall = async (phoneNumber, patientName) => {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${ACCOUNT_SID}/Calls.json`;

    const twiml = `
    <Response>
      <Say voice="alice" language="en-IN">
        Hello ${patientName}, your medical order is now ready at the pharmacy. Please collect your medicines from the counter. Thank you.
      </Say>
    </Response>
  `.trim();

    const body = new URLSearchParams({
        To: phoneNumber,
        From: FROM_NUMBER,
        Twiml: twiml
    });

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + btoa(`${ACCOUNT_SID}:${AUTH_TOKEN}`),
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: body.toString()
        });

        const data = await response.json();
        if (response.ok) {
            console.log(`✅ Twilio Call initiated for ${patientName} at ${phoneNumber}:`, data.sid);
            return { success: true, sid: data.sid };
        } else {
            console.error("❌ Twilio Call API Error:", data.message);
            return { success: false, error: data.message };
        }
    } catch (err) {
        console.error("❌ Network error during Twilio call:", err);
        return { success: false, error: "Network error" };
    }
};

/**
 * Sends an SMS via Twilio when an order is accepted by the pharmacy.
 */
export const sendOrderAcceptedSMS = async (phoneNumber, patientName, orderId, paymentUrl) => {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${ACCOUNT_SID}/Messages.json`;

    const body = new URLSearchParams({
        To: phoneNumber,
        From: FROM_NUMBER,
        Body: `Your order is ready. Please proceed with the payment to complete your order: ${paymentUrl}`
    });

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + btoa(`${ACCOUNT_SID}:${AUTH_TOKEN}`),
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: body.toString()
        });

        const data = await response.json();
        if (response.ok) {
            console.log(`✅ Twilio SMS sent to ${patientName} at ${phoneNumber}:`, data.sid);
            return { success: true, sid: data.sid };
        } else {
            console.error("❌ Twilio SMS API Error:", data.message);
            return { success: false, error: data.message };
        }
    } catch (err) {
        console.error("❌ Network error during Twilio SMS:", err);
        return { success: false, error: "Network error" };
    }
};
