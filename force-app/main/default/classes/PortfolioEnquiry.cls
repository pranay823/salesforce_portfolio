@RestResource(urlMapping='/portfolio/enquiries')
global with sharing class PortfolioEnquiry {
    private static final Set<String> SUBJECTS = new Set<String>{
        'Job Opportunity', 'Project Collaboration', 'Freelance Enquiry',
        'Technical Discussion', 'General Enquiry'
    };

    @HttpPost
    global static Map<String, Boolean> submit(
        String fullName, String email, String subject, String message, String website
    ) {
        if (String.isNotBlank(website) || String.isBlank(fullName) ||
            fullName.length() > 100 || String.isBlank(email) || email.length() > 80 ||
            !Pattern.matches('^[^\\s@]+@[^\\s@]+[.][^\\s@]+$', email.trim()) ||
            !SUBJECTS.contains(subject) || String.isBlank(message) || message.length() > 3000) {
            return result(400);
        }
        String address = email.trim().toLowerCase();
        // Unique per address and ten-minute time bucket, including concurrent retries.
        Long bucket = DateTime.now().getTime() / 600000;
        String key = EncodingUtil.convertToHex(Crypto.generateDigest(
            'SHA-256', Blob.valueOf(address + ':' + String.valueOf(bucket))
        ));
        Portfolio_Enquiry__c enquiry = new Portfolio_Enquiry__c(
            Full_Name__c = fullName.trim(), Email__c = address,
            Subject__c = subject, Message__c = message.trim(), Submission_Key__c = key
        );
        try {
            // Write-only gateway. Guests have class access but no direct object access.
            // Only these validated fields are accepted. No client-provided IDs or owners.
            insert as system enquiry;
            return result(201);
        } catch (DmlException ex) {
            return result(ex.getDmlType(0) == StatusCode.DUPLICATE_VALUE ? 409 : 500);
        }
    }

    private static Map<String, Boolean> result(Integer code) {
        RestContext.response.statusCode = code;
        return new Map<String, Boolean>{'saved' => code == 201};
    }
}
