import axios from 'axios';

export async function getCityStateByPin(pin: string) {
  if (!pin || pin.length !== 6) return null;
  try {
    const res = await axios.get(`https://api.postalpincode.in/pincode/${pin}`);
    const data = res.data?.[0]?.PostOffice?.[0];
    if (data) {
      return {
        city: data.District,
        state: data.State,
      };
    }
    return null;
  } catch (e) {
    return null;
  }
}
