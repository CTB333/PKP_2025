# 📘 Instructions

## ✅ Pre-Requisites

Before deploying to AWS Amplify, make sure you have the following ready:

- **An EC2 server**: Launch an EC2 instance to execute the Terraform code.
- **EC2 instance name**: Note down the name of the EC2 server you created.
- **AWS key pair (`.pem` file)**: Ensure you have the correct private key to access the EC2 server via SSH.
- **Terraform code path**: Know the exact path to the directory containing your Terraform scripts.

---

## 🧭 Steps

### 1. Copy your Terraform code to the EC2 instance

Replace the `{}` placeholders with your actual values:

- `{KEY_PATH}`: Path to your `.pem` file /Users/ctb/RIT/cloud_systems/PairOneV.pem
- `{FROM}`: Local path to the Terraform code directory /Users/ctb/Programming/PKP_2024/terraform
- `{EC2}`: Public DNS or IP address of your EC2 instance ec2-54-174-239-149.compute-1.amazonaws.com

```bash
scp -i {KEY_PATH} -r {FROM} ec2-user@{EC2}:terraform
scp -i /Users/ctb/RIT/cloud_systems/PairOneV.pem -r /Users/ctb/Programming/PKP_2024/terraform ec2-user@ec2-13-218-246-107.compute-1.amazonaws.com:terraform
```

Use `scp` to securely copy your code to the EC2 instance.

### 2. SSH into the EC2 instance and run the `install.sh` script

SSH into the EC2 instance using your key file, navigate to the `terraform` directory, make `install.sh` executable, and run it.

```bash
ssh -i {KEY_PATH} ec2-user@{EC2}
ssh -i /Users/ctb/RIT/cloud_systems/PairOneV.pem ec2-user@ec2-13-218-246-107.compute-1.amazonaws.com
cd terraform && chmod +x install.sh && ./install.sh
```

---

You're all set! 🎉 Let me know if you want to add environment variable setup, `terraform init`, `plan`, or `apply` steps.
