@IsTest
private class PortfolioEnquiryTest {
    @IsTest static void savesOnce() {
        RestContext.response = new RestResponse();
        Map<String, Boolean> response = PortfolioEnquiry.submit(
            ' Test Person ', 'TEST@example.com', 'Job Opportunity', ' Hello ', ''
        );
        Assert.isTrue(response.get('saved'));
        Assert.areEqual(201, RestContext.response.statusCode);
        PortfolioEnquiry.submit('Test Person','test@example.com','Job Opportunity','Hello','');
        Assert.areEqual(409, RestContext.response.statusCode);
        List<Portfolio_Enquiry__c> rows = [
            SELECT Full_Name__c, Email__c, Message__c FROM Portfolio_Enquiry__c WITH SYSTEM_MODE
        ];
        Assert.areEqual(1, rows.size());
        Assert.areEqual('Test Person', rows[0].Full_Name__c);
        Assert.areEqual('test@example.com', rows[0].Email__c);
        Assert.areEqual('Hello', rows[0].Message__c);
    }

    @IsTest static void rejectsBadInput() {
        RestContext.response = new RestResponse();
        String email = 'visitor@example.com';
        String subject = 'General Enquiry';
        Assert.isFalse(PortfolioEnquiry.submit('A', 'bad', subject, 'Hi', '').get('saved'));
        Assert.isFalse(PortfolioEnquiry.submit('A', email, subject, ' ', '').get('saved'));
        Assert.isFalse(PortfolioEnquiry.submit('A', email, subject, 'Hi', 'bot').get('saved'));
        Assert.isFalse(PortfolioEnquiry.submit('A', email, 'Other', 'Hi', '').get('saved'));
        Assert.isFalse(PortfolioEnquiry.submit('A', email, subject, 'x'.repeat(3001), '').get('saved'));
        Assert.areEqual(400, RestContext.response.statusCode);
        Assert.areEqual(0, [SELECT count() FROM Portfolio_Enquiry__c WITH SYSTEM_MODE]);
    }
}
