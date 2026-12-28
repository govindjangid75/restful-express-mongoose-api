import crypto from 'crypto'

const generateRestToken = () => {

    const rowToken=crypto.randomBytes(32).toString('hex')
    const hashedToken=crypto.createHash('sha256').update(rowToken).digest('hex')
    return hashedToken
    
}

export {generateRestToken}