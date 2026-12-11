import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { Check, CircleCheckBig, RotateCcw, X } from "lucide-react"

import { NOW, TOASTER, ago, formatDate, initials, reviews as seedReviews, userById } from "@/examples/iam/data"
import type { ReviewDecision } from "@/examples/iam/data"
import { PageHeader } from "@/examples/iam/page"
import { rowLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Route = createFileRoute("/examples/iam/reviews")({
  component: ReviewsPage,
})

const daysLeft = (iso: string) => Math.ceil((new Date(iso).getTime() - NOW.getTime()) / 86_400_000)

function ReviewsPage() {
  const [reviews, setReviews] = useState(seedReviews)

  const decide = (reviewId: string, itemId: string, decision: ReviewDecision) =>
    setReviews((list) =>
      list.map((r) =>
        r.id === reviewId
          ? { ...r, items: r.items.map((i) => (i.id === itemId ? { ...i, decision } : i)) }
          : r
      )
    )

  return (
    <>
      <PageHeader
        title="Access reviews"
        description="Confirm that people still need the access they hold. Revoked access is removed when the review closes."
      />
      <Tabs defaultValue={reviews[0].id} className="gap-4">
        <TabsList>
          {reviews.map((review) => {
            const pending = review.items.filter((i) => i.decision === "pending").length
            return (
              <TabsTrigger key={review.id} value={review.id}>
                {review.name}
                {pending > 0 && <Badge variant="secondary">{pending}</Badge>}
              </TabsTrigger>
            )
          })}
        </TabsList>
        {reviews.map((review) => {
          const decided = review.items.filter((i) => i.decision !== "pending").length
          const pending = review.items.filter((i) => i.decision === "pending")
          const left = daysLeft(review.due)
          return (
            <TabsContent key={review.id} value={review.id} className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>{review.name}</CardTitle>
                  <CardDescription>
                    {review.description} Reviewer: {userById(review.reviewer)?.name}.
                  </CardDescription>
                  <CardAction>
                    <Badge variant={left <= 10 ? "destructive" : "outline"}>
                      Due {formatDate(review.due)} · {left} days left
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <Progress value={review.items.length ? Math.round((decided / review.items.length) * 100) : 100} locale="en-US">
                    <ProgressLabel>
                      {decided} of {review.items.length} decided
                    </ProgressLabel>
                    <ProgressValue className="ml-auto" />
                  </Progress>
                </CardContent>
              </Card>

              {pending.length === 0 ? (
                <Empty className="border border-dashed">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <CircleCheckBig />
                    </EmptyMedia>
                    <EmptyTitle>Every decision is in</EmptyTitle>
                    <EmptyDescription>
                      Close the review to apply {review.items.filter((i) => i.decision === "revoked").length} revocations.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button onClick={() => toast.success(`${review.name} closed`, TOASTER)}>Close review</Button>
                  </EmptyContent>
                </Empty>
              ) : null}

              <ItemGroup className="gap-2">
                {review.items.map((item) => {
                  const person = userById(item.user)
                  return (
                    <Item key={item.id} variant="outline" className={item.decision !== "pending" ? "opacity-70" : undefined}>
                      <ItemMedia>
                        <Avatar>
                          <AvatarFallback>{initials(person?.name ?? "?")}</AvatarFallback>
                        </Avatar>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>
                          <Link to="/examples/iam/users/$id" params={{ id: item.user }} className={rowLink}>
                            {person?.name}
                          </Link>
                          <span className="font-normal text-muted-foreground">· {item.access}</span>
                        </ItemTitle>
                        <ItemDescription>
                          {item.reason}. Last used {ago(item.lastUsed)}.
                        </ItemDescription>
                      </ItemContent>
                      <ItemActions>
                        {item.decision === "pending" ? (
                          <ButtonGroup>
                            <Button variant="outline" size="sm" onClick={() => decide(review.id, item.id, "approved")}>
                              <Check data-icon="inline-start" />
                              Keep
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => decide(review.id, item.id, "revoked")}>
                              <X data-icon="inline-start" />
                              Revoke
                            </Button>
                          </ButtonGroup>
                        ) : (
                          <>
                            <Badge variant={item.decision === "approved" ? "secondary" : "destructive"} className="capitalize">
                              {item.decision}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label="Undo decision"
                              onClick={() => decide(review.id, item.id, "pending")}
                            >
                              <RotateCcw />
                            </Button>
                          </>
                        )}
                      </ItemActions>
                    </Item>
                  )
                })}
              </ItemGroup>
            </TabsContent>
          )
        })}
      </Tabs>
    </>
  )
}
