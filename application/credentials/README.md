# Credentials Folder


## Overview

This folder **MUST** contain essential tutorials, credentials, and information for the CTO or other authorized members of the 
company to securely access various components of the application. Please follow the instructions carefully to ensure 
proper access and management of the infrastructure. The `GitHub Master` or the `Technical Writer` are responsible for keeping this section 
up to date with the latest information.

## Contents

- **SSH Access to Cloud Server**
  - Guide on how to securely connect to the cloud server via SSH.
  - Includes instructions on key management, login procedures, PEM files (if needed), and troubleshooting common issues.

  - | **Item**               | **Credentials**                                      |
    |------------------------|------------------------------------------------------|
    | **Website URL**        | http://54.177.160.13:3000/     |
    | **SSH URL**            | ec2-54-177-160-13.us-west-1.compute.amazonaws.com                                     |
    | **SSH Username**       | ec2-user                             |
    | **SSH Password/Key**   | CSC648PemKey.pem                           |
    | **Database URL**       | database-test1.c7sguwa00v51.us-west-1.rds.amazonaws.com                              |
    | **Database Username**  | admin                        |
    | **Database Password**  | TeamPhyveT5                        |


  1. Download the PEM file located in the applications/credentials folder of the Git Repo. This is the key that will be needed to SSH access into the cloud server.

  2. Change the permissions of the PEM file to read only. (2 methods)
    - For Linux/Mac Terminal: chmod 400 {PEM_filename}
    - For Windows: Use the GUI method
      - In the File Explorer, navigate to where the PEM file is located in your file system.
      
      - Right click on the PEM file and Select Properties. This will open a window containing information about the file.
      
      - Navigate to the Security tab and disable inheritance. Then remove all users from the permission entries table (except the current user). If you end up removing all users, add yourself back into the permission entry table, giving yourself Read access.
      
      - Edit the current user to only have read access.

  3. Attempt to SSH into the cloud server.
    - Navigate to the folder containing the PEM file.

    - Obtain the DNS IPv4 endpoint for the Cloud Server Instance. Since the DNS endpoint is randomized on reinitialization of the Cloud Server Instance, you may have to ask the software engineering team for the new DNS endpoint. Or if you have access to the instance on AWS, you may copy the Public IPv4 DNS address in the Instance Details. Try the endpoint detailed in the credentials folder.

    - Type in the following command into the terminal, replacing the PEM file and the IPv4 address placeholders with their respective strings. The Public IPv4 DNS changes, so check before connecting.

    - ssh -i {PEM_filename_including_extension} ec2-user@{IPv4_address}
    - Example: ssh -i CSC648PemKey.pem ec2-user@ec2-54-177-160-13.us-west-1.compute.amazonaws.com

  4. Confirm any messages printed by the terminal by either entering ‘y’ or ‘Enter’. If successful you will now have SSH Access to the cloud server! If you have any issues, questions, or concerns, contact the software engineering team.


- **SSH Access to Database**
  - Tutorial for accessing the database server securely using SSH.
  - Details on database credentials, security best practices, and maintaining access logs.

  - While SSH’d into the EC2 instance:
    1) mysql -h endpoint -P 3306 -u admin -p
    2) Enter password when prompted (anything you type will be invisible)

- **API Keys and Secret Management**
  - Instructions on how to securely store, retrieve, and rotate API keys and other sensitive secrets.
  - Includes guidance on using vaults or environment variables for enhanced security.

  - No API Keys or Secrets yet. Team has yet to gain knowledge in this field.


## Security Guidelines

- **Access Control**
  - Ensure that only authorized personnel have access to the credentials in this folder.
  - Regularly review and update access permissions to maintain security.

  - Only those with Github access to this repository will have access to the credentials in this folder
  - Access permissions will be regularly reviewed on a weekly basis.

- **Key Rotation**
  - Follow the recommended practices for rotating SSH keys, API keys, and other sensitive credentials.
  - Update the documentation in this folder whenever changes are made.

  - Sensitive Credentials such as SSH keys and API keys will remain permanent unless there is a need to change keys. Old keys will be deprecated, and subsequent access to SSH or APIs will require new key pairs to be generated.

- **Incident Reporting**
  - Report any suspicious activity or potential security breaches immediately.
  - Follow the company's incident response procedures as outlined in the security policy.

  - Any suspicious activity will be reported to the whole team, and the team will investigate the security breach and make security patches to prevent further security breaches.

## Contact Information

If you encounter any issues or require additional access, please contact the CTO or the designated team member 
responsible for cloud instance management. Ensure all communications are secure and adhere to the team's security protocols.

--- 

**Credentials Folder:** 🎯 Target locked!. This folder is the vault that holds the keys to the 
kingdom—**do not** rename it, or you might open a portal to chaos! The CTO has a sixth sense for these things, 
and we’d hate to see what happens if this folder goes rogue. Stay tuned for more secrets when we hit Milestone 1! 🔐


---



