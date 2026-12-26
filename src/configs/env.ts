import path from 'node:path'
import fs from 'node:fs'
import dotenv  from 'dotenv'
import {z} from 'zod'

const TEST_ENV = process.env.TEST_ENV ?? "prod"
const root = path.join(__dirname,"..","..")

const layered = [path.join(root, ".env"), path.join(root, "env", `.env.${TEST_ENV}`)]

for(let file of layered){
    if(fs.existsSync(file)){
        dotenv.config({path: file, override : false, quiet: true})
    }
}

const bool = z.enum(['true','false', '1', '0']).default('false').transform((v) => 'true' === v || '1'=== v)

/** EnvSchema object => carries Baseurl, ApiBaseUrl, User Credentials, Log_level, API_SLA_MS, DB Creds, AI API creds, Cloud, Microservices */
export const EnvSchema = z.object({
    TEST_ENV : z.enum(['prod', 'local', 'dev']).default('prod'),

    BASE_URL : z.url(),
    API_BASE_URL : z.url(),

    CUSTOMER_EMAIL : z.string(),
    CUSTOMER_PASSWORD : z.string(),
    ADMIN_EMAIL : z.string(),
    ADMIN_PASSWORD : z.string(),

    LOG_LEVEL : z.enum(['info', 'warn', 'error', 'debug', 'silent']).default('info'),

    DB_ENABLED : bool,
    DB_HOST : z.string().default('localhost'),
    DB_PORT : z.coerce.number().int().positive().default(3306),
    DB_NAME : z.string().default('toolshop'),
    DB_PASSWORD : z.string().min(1).default('root'),
    
    API_SLA_MS : z.coerce.number().int().positive().default(3000)
})

export type ENV = z.infer<typeof EnvSchema>

export function parseEnv(source : NodeJS.ProcessEnv) : ENV {
    const result = EnvSchema.safeParse({...source, TEST_ENV: source.TEST_ENV ?? TEST_ENV})

    if(!result.success){
        const issues = result.error.issues.map((i) => 
            `${i.path.join(".")} : ${i.message}`).join("\n")
        throw new Error(`Invalid test environment configuration (TEST_ENV = ${TEST_ENV} : ${issues})`)
    }
    return result.data
}

export const ENV = parseEnv(process.env)
export default ENV