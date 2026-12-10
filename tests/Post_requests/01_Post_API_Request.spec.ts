import { test, expect } from '@playwright/test';
import postApiRequest from '../../test-data/api_requests/post_api_request.json';

test.use({
    baseURL: process.env.BASE_URL || 'https://restful-booker.herokuapp.com/',
});

test('Create a new booking', { tag: ['@smoke'] }, async ({ request }) => {
    // Validate the booking dates
    const { checkin, checkout } = postApiRequest.bookingdates;
    expect(new Date(checkin) < new Date(checkout)).toBe(true);

    // Send the POST request
    const postAPIResponse = await request.post('/booking', {
        data: postApiRequest,
    });
    // Convert the POST API response to JSON
    const jsonPostAPIResponse = await postAPIResponse.json();
    // Log the POST API response in beautiful format
    console.log(`POST API response: `, JSON.stringify(jsonPostAPIResponse, null, 2));

    // Validate the POST API response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    expect(jsonPostAPIResponse.booking.firstname).toBe(postApiRequest.firstname);
    expect(jsonPostAPIResponse.booking.lastname).toBe(postApiRequest.lastname);
    expect(jsonPostAPIResponse.booking.totalprice).toBe(postApiRequest.totalprice);
    expect(jsonPostAPIResponse.booking.depositpaid).toBe(postApiRequest.depositpaid);
    const dates = jsonPostAPIResponse.booking.bookingdates;

    expect(dates.checkin).toBe(postApiRequest.bookingdates.checkin);
    expect(dates.checkout).toBe(postApiRequest.bookingdates.checkout);
    expect(dates.checkin < dates.checkout).toBe(true);
    
    expect(jsonPostAPIResponse.booking.additionalneeds).toBe(postApiRequest.additionalneeds);
});